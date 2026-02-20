<?php

namespace App\Http\Controllers\Api\v1;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ProductController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return response()->json([
            'message' => "Product Fetched Successfully",
            'data' => Product::latest()->get()

        ], 200);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validator = Validator::make(
            $request->all(),
            [
                'name' => 'required',
                'category_id' => 'required',
                'brand_id' => 'required',
                'price' => 'required',
            ],
            [
                'name.required' => 'Product Name is Required',
                'category_id.required' => 'Category is Required',
                'brand_id.required' => 'Brand is Required',
                'price.required' => 'Price is Required',
            ]
        );

        if ($validator->fails()) {
            return response()->json([
                'message' => $validator->errors()->first(),
            ], 422);
        }
        // $product = Product::create($request->all());

        $product = new  Product();
        $product->name = $request->name;
        $product->category_id = $request->category_id;
        $product->brand_id = $request->brand_id;
        $product->short_description = $request->short_description;
        $product->description = $request->description;
        $product->price = $request->price;
        $product->comparative_price = $request->comparative_price;
        $product->sku = $request->sku;
        $product->barcode = $request->barcode;
        $product->quantity = $request->quantity;
        $product->status = $request->status;
        $product->featured = $request->featured;
        $product->sizes = $request->sizes ? explode(',', $request->sizes) : null;

        if ($request->hasFile('images')) {
            $images = [];
            foreach ($request->file('images') as $image) {
                $path = $image->store('products', 'public');
                $images[] = $path;
            }
            $product->images = json_encode($images);
        } else {
            $product->images = null;
        }


        $product->save();





        return response()->json([
            'message' => "Product Created Successfully",
            'data' => $product
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
        $product = Product::find($id);
        if (!$product) {
            return response()->json([
                'message' => 'Product Not Find',
            ], 404);
        }
        return response()->json([
            'message' => "Product Fetched Successfully",
            'data' => $product
        ], 200);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        dd($request->all());
        $product = Product::find($id);
        if (!$product) {
            return response()->json([
                'message' => 'Product Not Find',
            ], 404);
        }
        $product->name = $request->name;
        $product->category_id = $request->category_id;
        $product->brand_id = $request->brand_id;
        $product->short_description = $request->short_description;
        $product->description = $request->description;
        $product->price = $request->price;
        $product->comparative_price = $request->comparative_price;
        $product->sku = $request->sku;
        $product->barcode = $request->barcode;
        $product->quantity = $request->quantity;
        $product->status = $request->status;
        $product->featured = $request->featured;

        $product->sizes = $request->sizes ? explode(',', $request->sizes) : null;



        if ($request->hasFile('images')) {
            $images = [];
            foreach ($request->file('images') as $image) {
                $path = $image->store('products', 'public');
                $images[] = $path;
            }
            $product->images = json_encode($images);
        }




        return response()->json([
            'message' => "Product Updated Successfully",
            'data' => $product
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {

        $product = Product::find($id);
        if (!$product) {
            return response()->json([
                'message' => 'Product Not Find',
            ], 404);
        }

        //delete images from storage
        if ($product->images) {
            $images = json_decode($product->images);
            foreach ($images as $image) {
                if (file_exists(public_path('storage/' . $image))) {
                    unlink(public_path('storage/' . $image));
                }
            }
        }
        $product->delete();
        return response()->json([
            'message' => "Product Deleted Successfully",
        ], 200);
    }
}
