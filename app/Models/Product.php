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
}
