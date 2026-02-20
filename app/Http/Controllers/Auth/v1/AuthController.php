<?php

namespace App\Http\Controllers\Auth\v1;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;

class AuthController extends Controller
{

    public function register(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required',
            'email' => 'required|email',
            'password' => 'required|min:8|confirmed',
        ], [
            'name.required' => 'Must Enter User Name',
            'email.required' => 'Please Enter User Email..',
            'email.email' => 'Please enter correct Email Format'
        ]);


        if ($validator->fails()) {
            return response()->json([
                'message' => "Validation Errors",
                'errors' => $validator->errors()
            ], 422);
        }

        $userExists = User::where('email', $request->email)->first();


        if ($userExists) {
            return response()->json([
                'message' => "User Alredy Exists",

            ], 401);
        }

        $user = new User();
        $user->name = $request->name;
        $user->email = $request->email;
        $user->password = Hash::make($request->password);
        $user->save();

        $token = $user->createToken($request->email)->plainTextToken;

        return response()->json([
            'message' => "User Registration Successfully..",
            'user' => $user,
            'token' => $token,
        ], 201);
    }

    public function login(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'email' => 'required|email',
            'password' => 'required',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => "Validation Errors",
                'errors' => $validator->errors()
            ], 422);
        }

        $user = User::where('email', $request->email)->first();

        if (!$user) {
            return response()->json([
                'message' => "User Not Found",
            ], 401);
        }

        // ✅ Correct password check
        if (!Hash::check($request->password, $user->password)) {
            return response()->json([
                'message' => "Credentials Wrong",
            ], 401);
        }

        $token = $user->createToken($request->email)->plainTextToken;

        return response()->json([
            'message' => "User Login Successfully..",
            'token' => $token,
            'user' => $user,
        ], 200);
    }


    public function logout(Request $request)
    {
        $request->user()->tokens()->delete();

        return response()->json([
            'message' => "User Logout Successfully"
        ], 200);
    }

    public function adminLogin(Request $request)
    {
        $admin = User::where('email', $request->email)
            ->where('user_type', 'admin')
            ->first();

        if (!$admin || !Hash::check($request->password, $admin->password)) {
            return response()->json([
                'message' => 'Invalid Credentials'
            ], 401);
        }

        $token = $admin->createToken('admin_token')->plainTextToken;

        return response()->json([
            'message' => 'Admin Login Successful',
            'token' => $token,
            'admin' => $admin
        ]);
    }
}
