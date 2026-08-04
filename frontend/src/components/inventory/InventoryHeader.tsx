interface InventoryHeaderProps {
  onAddMedicine: () => void;
}

function InventoryHeader({ onAddMedicine }: InventoryHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
  Medicine Inventory
</h1>

        <p className="text-gray-500  dark:text-gray-300 mt-1">
          Manage all medicines and stock information.
        </p>
      </div>

      <button
        onClick={onAddMedicine}
        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-medium transition"
      >
        + Add Medicine
      </button>
    </div>
  );
}

export default InventoryHeader;
