import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useBudget } from '../context/BudgetContext';
import { Category } from '../types';
import CategoryList from '../components/categories/CategoryList';
import CategoryForm from '../components/categories/CategoryForm';
import Modal from '../components/ui/Modal';
import Button from '../components/ui/Button';

export default function CategoriesPage() {
  const { categories, addCategory, updateCategory, deleteCategory } = useBudget();
  const [showModal, setShowModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  const handleEdit = (cat: Category) => {
    setEditingCategory(cat);
    setShowModal(true);
  };

  const handleSubmit = (catData: Omit<Category, 'id'>) => {
    if (editingCategory) {
      updateCategory(editingCategory.id, catData);
    } else {
      addCategory(catData);
    }
  };

  const handleClose = () => {
    setShowModal(false);
    setEditingCategory(null);
  };

  return (
    <div className="page-container">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-white">Категории</h1>
        <Button icon={<Plus size={18} />} onClick={() => setShowModal(true)}>
          Категория
        </Button>
      </div>

      <CategoryList categories={categories} onEdit={handleEdit} />

      <Modal
        isOpen={showModal}
        onClose={handleClose}
        title={editingCategory ? 'Редактировать категорию' : 'Новая категория'}
      >
        <CategoryForm
          category={editingCategory || undefined}
          onSubmit={handleSubmit}
          onClose={handleClose}
        />
        {editingCategory?.isCustom && (
          <div className="mt-4 pt-4 border-t border-dark-600">
            <Button
              variant="danger"
              fullWidth
              onClick={() => {
                deleteCategory(editingCategory.id);
                handleClose();
              }}
            >
              Удалить категорию
            </Button>
          </div>
        )}
      </Modal>
    </div>
  );
}
