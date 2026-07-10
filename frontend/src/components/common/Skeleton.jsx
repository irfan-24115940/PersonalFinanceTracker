export const Skeleton = ({ className = '', variant = 'rectangular' }) => {
  const baseClass = 'skeleton';
  
  const variants = {
    circular: 'rounded-full',
    text: 'rounded-md h-4',
    rectangular: 'rounded-xl',
  };

  return (
    <div className={`${baseClass} ${variants[variant]} ${className}`} />
  );
};

export const CardSkeleton = () => (
  <div className="glass-card p-6">
    <Skeleton className="h-6 w-1/3 mb-4" />
    <Skeleton className="h-10 w-full mb-4" />
    <Skeleton className="h-4 w-2/3" />
  </div>
);

export const TableRowSkeleton = ({ columns = 4 }) => (
  <tr>
    {Array.from({ length: columns }).map((_, i) => (
      <td key={i} className="py-4">
        <Skeleton className="h-4 w-full" />
      </td>
    ))}
  </tr>
);
