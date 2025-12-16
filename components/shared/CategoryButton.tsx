import { FC } from "react";
import { LucideIcon } from "lucide-react";

interface CategoryButtonProps {
  id: string;
  name: string;
  icon: LucideIcon;
  isActive: boolean;
  onClick: () => void;
}

const CategoryButton: FC<CategoryButtonProps> = ({
  name,
  icon: Icon,
  isActive,
  onClick,
}) => {
  return (
    <button
      onClick={onClick}
      disabled={isActive}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
        isActive
          ? "bg-blue-600 text-white shadow-lg shadow-blue-500/50 cursor-default"
          : "bg-slate-800 text-slate-300 hover:bg-slate-700 cursor-pointer"
      }`}
    >
      <Icon className="w-4 h-4" />
      {name}
    </button>
  );
};

export default CategoryButton;
