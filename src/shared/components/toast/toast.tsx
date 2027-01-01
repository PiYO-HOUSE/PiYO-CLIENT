interface ToastProps {
  message: string
}

export const Toast = ({ message }: ToastProps) => {
  return (
    <p className="w-fit rounded-full bg-background-dim px-5 py-3 text-center text-body-14-m text-text-on-fill">
      {message}
    </p>
  )
}
