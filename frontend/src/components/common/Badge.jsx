export const Badge = ({ children, variant = 'gray', className = '', icon: Icon }) => {
  const variants = {
    success: 'badge-success',
    danger: 'badge-danger',
    warning: 'badge-warning',
    info: 'badge-info',
    purple: 'badge-purple',
    gray: 'badge-gray',
  };

  return (
    <span className={`badge ${variants[variant]} ${className}`}>
      {Icon && <Icon className="w-3 h-3" />}
      {children}
    </span>
  );
};
