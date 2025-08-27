type ErrorBlockProps = {
  message?: string;
  onRetry?: () => void;
};

export const ErrorBlock = ({
  message = "Ошибка загрузки",
  onRetry,
}: ErrorBlockProps) => {
  return (
    <div className="error-block">
      <h2 className="text-center">{message}</h2>
      {onRetry ? <button onClick={onRetry}>Повторить</button> : ""}
    </div>
  );
};
