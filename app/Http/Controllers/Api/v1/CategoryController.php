<?php

namespace App\Http\Controllers\Api\v1;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return response()->json([
            'message' => "Category Fetched Successfully",
            'data' => Category::latest()->get()

        ], 200);
    }



    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required',
        ]);

        Category::create([
            'name' => $request->name,
            'status' => $request->status,
        ]);

        return response()->json([
            'message' => 'Category Created Successfully'
        ], 201);
    }


    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $category = Category::find($id);
        if (!$category) {
            return response()->json([
                'message' => 'Category Not Find',
            ], 404);
        }
        return response()->json([
            'message' => $category,
        ], 200);
    }


    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //

        $category = Category::find($id);
        if (!$category) {
            return response()->json([
                'message' => 'Category Not Find',
            ], 404);
        }
        $request->validate([
            'name' => 'required',
        ]);

        $category->name = $request->name;
        $category->status = $request->status;
        $category->save();


        return response()->json([
            'message' => 'Category updated Successfully'
        ], 200);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
        $category = Category::find($id);
        if (!$category) {
            return response()->json([
                'message' => 'Category Not Find',
            ], 404);
        }

        $category->delete();

        return response()->json([
            'message' => 'Category Deleted Successfully'
        ], 200);
    }
}
