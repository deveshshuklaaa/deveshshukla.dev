import styles from './Tile.module.css';

const VARIANTS = ['light', 'dark', 'accent'];

export default function Tile({ variant = 'light', className, as: Tag = 'section', id, children, ...rest }) {
  const v = VARIANTS.includes(variant) ? variant : 'light';
  const cls = [styles.tile, styles[v], className].filter(Boolean).join(' ');
  return (
    <Tag id={id} className={cls} {...rest}>
      {children}
    </Tag>
  );
}
