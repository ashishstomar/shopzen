const Loading = () => {
  return (
    <section className="loading">
      <div></div>
    </section>
  );
};

export default Loading;

export const Skeleton = ({ width = "unset" }: { width?: string }) => {
  return (
    <div className="skeleton" style={{ width }}>
      <div></div>
      <div></div>
      <div></div>
    </div>
  );
};
