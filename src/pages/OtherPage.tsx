import { Link } from 'react-router';

type Props = {
  title: string;
};

export const OtherPage = ({ title }: Props) => {
  return (
    <>
      <title>{title}</title>
      <h1>{title}</h1>
      <Link to="/">ホーム</Link>
    </>
  );
};
