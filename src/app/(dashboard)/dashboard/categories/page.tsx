'use client';

import CategoryTable from '@/components/dashboard/categories/category-table';
import CreateCategoryModal from '@/components/dashboard/categories/create-category-modal';
import CreateSubcategoryModal from '@/components/dashboard/categories/create-subcategory-modal';
import SubcategoriesTable from '@/components/dashboard/categories/subcategories-table';
import DashboardTitle from '@/components/dashboard/ui/dashboard-title';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { ProductCategoryResponseDTO } from '@/services/generated/model/productCategoryResponseDTO';
import { useState } from 'react';

export default function CategoriesPage() {
  const [isCreateCategoryModalOpen, setIsCreateCategoryModalOpen] =
    useState(false);
  const [isCreateSubcategoryModalOpen, setIsCreateSubcategoryModalOpen] =
    useState(false);
  const [categoryToEdit, setCategoryToEdit] =
    useState<ProductCategoryResponseDTO | null>(null);
  const [subcategoryToEdit, setSubcategoryToEdit] =
    useState<ProductCategoryResponseDTO | null>(null);

  return (
    <main>
      <DashboardTitle title='Categorias' />

      <div className='mt-4'>
        <Tabs defaultValue='category'>
          <TabsList className='m-auto'>
            <TabsTrigger value='category'>Categoria</TabsTrigger>
            <TabsTrigger value='subcategory'>Subcategoria</TabsTrigger>
          </TabsList>

          <TabsContent value='category'>
            <CategoryTable
              onCreate={() => setIsCreateCategoryModalOpen(true)}
              onEdit={(category) => setCategoryToEdit(category)}
            />
          </TabsContent>

          <TabsContent value='subcategory'>
            <SubcategoriesTable
              onCreate={() => setIsCreateSubcategoryModalOpen(true)}
              onEdit={(subcategory) => setSubcategoryToEdit(subcategory)}
            />
          </TabsContent>
        </Tabs>
      </div>

      <CreateCategoryModal
        isOpen={isCreateCategoryModalOpen}
        onClose={() => setIsCreateCategoryModalOpen(false)}
      />
      <CreateCategoryModal
        isOpen={categoryToEdit !== null}
        category={categoryToEdit}
        onClose={() => setCategoryToEdit(null)}
      />
      <CreateSubcategoryModal
        isOpen={isCreateSubcategoryModalOpen}
        onClose={() => setIsCreateSubcategoryModalOpen(false)}
      />
      <CreateSubcategoryModal
        isOpen={subcategoryToEdit !== null}
        subcategory={subcategoryToEdit}
        onClose={() => setSubcategoryToEdit(null)}
      />
    </main>
  );
}
