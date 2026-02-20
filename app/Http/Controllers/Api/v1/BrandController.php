<?php

namespace App\Http\Controllers\Api\v1;

use App\Http\Controllers\Controller;
use App\Models\Brand;
use Illuminate\Http\Request;

class BrandController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return response()->json([
            'message' => "Brand Fetched Successfully",
            'data' => Brand::latest()->get()

        ], 200);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required',
        ]);

        Brand::create([
            'name' => $request->name,
            'status' => $request->status,
        ]);

        return response()->json([
            'message' => 'Brand Created Successfully'
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function update(Request $request, string $id)
    {
        //

        $brand = Brand::find($id);
        if (!$brand) {
            return response()->json([
                'message' => 'Brand Not Find',
            ], 404);
        }
        $request->validate([
            'name' => 'required',
        ]);

        $brand->name = $request->name;
        $brand->status = $request->status;
        $brand->save();


        return response()->json([
            'message' => 'Brand updated Successfully'
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
        $brand = Brand::find($id);
        if (!$brand) {
            return response()->json([
                'message' => 'Brand Not Find',
            ], 404);
        }

        $brand->delete();

        return response()->json([
            'message' => 'Brand Deleted Successfully'
        ], 200);
    }


    public function show(string $id)
    {
        $brand = Brand::find($id);
        if (!$brand) {
            return response()->json([
                'message' => 'Brand Not Find',
            ], 404);
        }



        return response()->json([
            'message' => $brand,
        ], 200);
    }
}
