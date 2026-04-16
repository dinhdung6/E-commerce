'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Edit2, Trash2, Eye, Search } from 'lucide-react'
import { Input } from '@/components/ui/input'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

/**
 * Mock product data
 * In a real application, this would come from an API
 */
const mockProducts = [
  {
    id: 1,
    name: 'Wireless Headphones Pro',
    category: 'Electronics',
    price: 129.99,
    stock: 245,
    status: 'active',
    image: '🎧',
  },
  {
    id: 2,
    name: 'Smartphone Stand',
    category: 'Accessories',
    price: 24.99,
    stock: 512,
    status: 'active',
    image: '📱',
  },
  {
    id: 3,
    name: 'USB-C Cable (3m)',
    category: 'Cables',
    price: 12.99,
    stock: 1024,
    status: 'active',
    image: '🔌',
  },
  {
    id: 4,
    name: '4K Webcam',
    category: 'Electronics',
    price: 89.99,
    stock: 78,
    status: 'active',
    image: '📹',
  },
  {
    id: 5,
    name: 'Mechanical Keyboard RGB',
    category: 'Peripherals',
    price: 159.99,
    stock: 156,
    status: 'active',
    image: '⌨️',
  },
  {
    id: 6,
    name: 'Wireless Mouse',
    category: 'Peripherals',
    price: 34.99,
    stock: 0,
    status: 'inactive',
    image: '🖱️',
  },
  {
    id: 7,
    name: 'Monitor Arm',
    category: 'Accessories',
    price: 79.99,
    stock: 89,
    status: 'active',
    image: '🖥️',
  },
  {
    id: 8,
    name: 'Laptop Stand Aluminum',
    category: 'Accessories',
    price: 49.99,
    stock: 234,
    status: 'active',
    image: '💻',
  },
]

/**
 * ProductList Component
 * 
 * Displays products in a responsive format:
 * - Table view on desktop
 * - Card view on mobile
 * - Search functionality
 * - Action buttons (edit, delete, view)
 */
export function ProductList() {
  const [searchTerm, setSearchTerm] = useState('')

  // Filter products based on search term
  const filteredProducts = mockProducts.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.category.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="flex gap-2">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-input border-border text-foreground"
          />
        </div>
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
          + Add Product
        </Button>
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block">
        <Card className="border-border bg-card overflow-hidden">
          <Table>
            <TableHeader className="bg-secondary">
              <TableRow className="border-border hover:bg-secondary">
                <TableHead className="text-foreground font-semibold">Product</TableHead>
                <TableHead className="text-foreground font-semibold">Category</TableHead>
                <TableHead className="text-right text-foreground font-semibold">Price</TableHead>
                <TableHead className="text-right text-foreground font-semibold">Stock</TableHead>
                <TableHead className="text-center text-foreground font-semibold">Status</TableHead>
                <TableHead className="text-right text-foreground font-semibold">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProducts.map((product) => (
                <TableRow key={product.id} className="border-border hover:bg-secondary/50 transition-colors">
                  {/* Product Name */}
                  <TableCell className="font-medium text-foreground">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{product.image}</span>
                      <span>{product.name}</span>
                    </div>
                  </TableCell>

                  {/* Category */}
                  <TableCell className="text-muted-foreground">{product.category}</TableCell>

                  {/* Price */}
                  <TableCell className="text-right text-foreground font-semibold">
                    ${product.price}
                  </TableCell>

                  {/* Stock */}
                  <TableCell className="text-right">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        product.stock > 0
                          ? 'bg-accent/10 text-accent'
                          : 'bg-destructive/10 text-destructive'
                      }`}
                    >
                      {product.stock}
                    </span>
                  </TableCell>

                  {/* Status */}
                  <TableCell className="text-center">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        product.status === 'active'
                          ? 'bg-accent/10 text-accent'
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      {product.status === 'active' ? '✓ Active' : '○ Inactive'}
                    </span>
                  </TableCell>

                  {/* Actions */}
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 hover:bg-secondary rounded-lg transition-colors text-muted-foreground hover:text-foreground">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 hover:bg-secondary rounded-lg transition-colors text-muted-foreground hover:text-foreground">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button className="p-2 hover:bg-destructive/10 rounded-lg transition-colors text-muted-foreground hover:text-destructive">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden grid gap-3">
        {filteredProducts.map((product) => (
          <Card key={product.id} className="border-border bg-card p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{product.image}</span>
                  <h3 className="font-semibold text-foreground">{product.name}</h3>
                </div>
                <p className="text-sm text-muted-foreground">{product.category}</p>
                <div className="flex items-center gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground">Price</p>
                    <p className="text-lg font-bold text-foreground">${product.price}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Stock</p>
                    <p
                      className={`text-lg font-bold ${
                        product.stock > 0 ? 'text-accent' : 'text-destructive'
                      }`}
                    >
                      {product.stock}
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <button className="p-2 hover:bg-secondary rounded-lg transition-colors text-muted-foreground hover:text-foreground">
                  <Eye className="w-4 h-4" />
                </button>
                <button className="p-2 hover:bg-secondary rounded-lg transition-colors text-muted-foreground hover:text-foreground">
                  <Edit2 className="w-4 h-4" />
                </button>
                <button className="p-2 hover:bg-destructive/10 rounded-lg transition-colors text-muted-foreground hover:text-destructive">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredProducts.length === 0 && (
        <Card className="border-border bg-card p-8 text-center">
          <p className="text-muted-foreground">No products found matching your search.</p>
        </Card>
      )}
    </div>
  )
}
