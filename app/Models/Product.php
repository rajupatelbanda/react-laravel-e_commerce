<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{

    protected $fillable = [
        'name',
        'category_id',
        'brand_id',
        'short_description',
        'description',
        'price',
        'comparative_price',
        'sku',
        'barcode',
        'quantity',
        'status',
        'featured',
        'sizes',
        'images',
    ];

    protected $casts = [
        'sizes' => 'array',
        'images' => 'array',
    ];
    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function brand()
    {
        return $this->belongsTo(Brand::class);
    }
}
