export const Spinner = ({ size = 24 }: { size?: number }) => (
  <span
    className="inline-block rounded-full border-2 border-primary/20 border-t-primary animate-spin-slow"
    style={{ width: size, height: size }}
    aria-label="Loading"
  />
);
