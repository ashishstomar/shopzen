const Loading = () => {
  return (
    <section className="loading">
      <div></div>
    </section>
  );
};

export default Loading;

interface SkeletonProps {
  width?: string;
  length?: number;
}

export const Skeleton = ({ width = "unset", length = 3 }: SkeletonProps) => {
  const skeletons = Array.from({ length }, (_, i) => <div key={i}></div>);

  return (
    <div className="skeleton" style={{ width }}>
      {skeletons}
    </div>
  );
};
