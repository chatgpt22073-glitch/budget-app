import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useBudget } from '../context/BudgetContext';
import { Goal } from '../types';
import { formatCurrency } from '../utils/formatters';
import GoalList from '../components/goals/GoalList';
import GoalForm from '../components/goals/GoalForm';
import Modal from '../components/ui/Modal';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import ProgressBar from '../components/ui/ProgressBar';

export default function GoalsPage() {
  const { goals, addGoal, updateGoal, deleteGoal, contributeToGoal } = useBudget();
  const [showGoalModal, setShowGoalModal] = useState(false);
  const [showContributeModal, setShowContributeModal] = useState(false);
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null);
  const [contributingGoalId, setContributingGoalId] = useState<string | null>(null);
  const [contributeAmount, setContributeAmount] = useState('');

  const contributingGoal = goals.find((g) => g.id === contributingGoalId);

  const handleEdit = (goal: Goal) => {
    setEditingGoal(goal);
    setShowGoalModal(true);
  };

  const handleContribute = (goalId: string) => {
    setContributingGoalId(goalId);
    setContributeAmount('');
    setShowContributeModal(true);
  };

  const handleSubmitGoal = (goalData: Omit<Goal, 'id' | 'createdAt' | 'status'>) => {
    if (editingGoal) {
      updateGoal(editingGoal.id, goalData);
    } else {
      addGoal(goalData);
    }
  };

  const handleSubmitContribute = () => {
    const amount = parseFloat(contributeAmount);
    if (!amount || !contributingGoalId) return;
    contributeToGoal(contributingGoalId, amount);
    setShowContributeModal(false);
  };

  const handleCloseGoalModal = () => {
    setShowGoalModal(false);
    setEditingGoal(null);
  };

  return (
    <div className="page-container">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-white">Финансовые цели</h1>
        <Button icon={<Plus size={18} />} onClick={() => setShowGoalModal(true)}>
          Цель
        </Button>
      </div>

      <GoalList goals={goals} onContribute={handleContribute} onEdit={handleEdit} />

      <Modal
        isOpen={showGoalModal}
        onClose={handleCloseGoalModal}
        title={editingGoal ? 'Редактировать цель' : 'Новая цель'}
      >
        <GoalForm
          goal={editingGoal || undefined}
          onSubmit={handleSubmitGoal}
          onClose={handleCloseGoalModal}
        />
        {editingGoal && (
          <div className="mt-4 pt-4 border-t border-dark-600">
            <Button
              variant="danger"
              fullWidth
              onClick={() => {
                deleteGoal(editingGoal.id);
                handleCloseGoalModal();
              }}
            >
              Удалить цель
            </Button>
          </div>
        )}
      </Modal>

      <Modal
        isOpen={showContributeModal}
        onClose={() => setShowContributeModal(false)}
        title="Пополнить цель"
        size="sm"
      >
        {contributingGoal && (
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-400 mb-2">{contributingGoal.name}</p>
              <ProgressBar
                value={(contributingGoal.currentAmount / contributingGoal.targetAmount) * 100}
                color={contributingGoal.color}
                size="md"
                showLabel
                label={`${formatCurrency(contributingGoal.currentAmount)} из ${formatCurrency(contributingGoal.targetAmount)}`}
              />
            </div>

            {contributeAmount && parseFloat(contributeAmount) > 0 && (
              <div className="bg-emerald-500/5 border border-emerald-500/10 rounded-xl p-3">
                <p className="text-xs text-gray-400 mb-1">После пополнения:</p>
                <ProgressBar
                  value={
                    ((contributingGoal.currentAmount + parseFloat(contributeAmount)) /
                      contributingGoal.targetAmount) *
                    100
                  }
                  color="emerald"
                  size="sm"
                />
                <p className="text-xs text-emerald-400 mt-1">
                  {formatCurrency(contributingGoal.currentAmount + parseFloat(contributeAmount))} из{' '}
                  {formatCurrency(contributingGoal.targetAmount)}
                </p>
              </div>
            )}

            <Input
              label="Сумма пополнения"
              type="number"
              value={contributeAmount}
              onChange={(e) => setContributeAmount(e.target.value)}
              placeholder="0"
              min={0}
            />

            <div className="flex gap-3">
              <Button variant="ghost" onClick={() => setShowContributeModal(false)} className="flex-1">
                Отмена
              </Button>
              <Button
                variant="primary"
                onClick={handleSubmitContribute}
                className="flex-1"
                disabled={!contributeAmount || parseFloat(contributeAmount) <= 0}
              >
                Пополнить
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
