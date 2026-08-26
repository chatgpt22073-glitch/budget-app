import { useState } from 'react';
import { Plus, Repeat } from 'lucide-react';
import { useBudget } from '../context/BudgetContext';
import RecurringCard from '../components/recurring/RecurringCard';
import RecurringForm from '../components/recurring/RecurringForm';
import Modal from '../components/ui/Modal';
import Button from '../components/ui/Button';

export default function RecurringPage() {
  const { recurringPayments, addRecurring, updateRecurring, deleteRecurring } = useBudget();
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="page-container">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-[var(--text-primary)]">Регулярные платежи</h1>
        <Button icon={<Plus size={18} />} onClick={() => setShowModal(true)}>
          Платёж
        </Button>
      </div>

      {recurringPayments.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-[var(--text-muted)]">
          <Repeat size={48} strokeWidth={1} className="mb-3" />
          <p className="text-base font-medium">Нет регулярных платежей</p>
          <p className="text-sm mt-1">Добавьте подписки и повторяющиеся расходы</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {recurringPayments.map((r) => (
            <RecurringCard
              key={r.id}
              payment={r}
              onToggle={(id, isActive) => updateRecurring(id, { isActive })}
              onDelete={deleteRecurring}
            />
          ))}
        </div>
      )}

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Новый регулярный платёж"
      >
        <RecurringForm
          onSubmit={(data) => addRecurring(data)}
          onClose={() => setShowModal(false)}
        />
      </Modal>
    </div>
  );
}
