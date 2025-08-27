export interface CardTableProps {
  article: string;
  manufacturer: string;
  color: string;
  material: string;
  season: string;
  reason: string;
}

export const ProductTable = ({
  article,
  manufacturer,
  color,
  material,
  season,
  reason,
}: CardTableProps) => {
  return (
    <table className="table table-bordered">
      <tbody>
        <tr>
          <td>Артикул</td>
          <td>{article}</td>
        </tr>
        <tr>
          <td>Производитель</td>
          <td>{manufacturer}</td>
        </tr>
        <tr>
          <td>Цвет</td>
          <td>{color}</td>
        </tr>
        <tr>
          <td>Материалы</td>
          <td>{material}</td>
        </tr>
        <tr>
          <td>Сезон</td>
          <td>{season}</td>
        </tr>
        <tr>
          <td>Повод</td>
          <td>{reason}</td>
        </tr>
      </tbody>
    </table>
  );
};
