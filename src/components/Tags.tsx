export const Tags = ({ names }: { names: string[] }) => (
  <ul className="tags">
    {names.map((name) => (
      <li key={name} className="tags__tag">
        {name}
      </li>
    ))}
  </ul>
);
