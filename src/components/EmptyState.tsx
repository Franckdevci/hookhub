import { SearchX } from "lucide-react";

export default function EmptyState() {
  return (
    <div className="animate-fade-in-up flex flex-col items-center justify-center py-20 text-center">
      <SearchX size={40} className="mb-4 text-gray-300" />
      <h3 className="text-base font-semibold text-gray-700">No hooks found</h3>
      <p className="mt-1 text-sm text-gray-400">
        Try adjusting your filters or search term.
      </p>
    </div>
  );
}
