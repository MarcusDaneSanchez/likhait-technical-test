class Expense < ApplicationRecord
  belongs_to :category

  alias_attribute :date, :expense_date

  before_validation :copy_date_to_expense_date

  validates :description, presence: true
  validates :amount, numericality: { greater_than: 0 }
  validates :expense_date, presence: true

  private

  def copy_date_to_expense_date
    self.expense_date = date if expense_date.blank? && date.present?
  end
end
