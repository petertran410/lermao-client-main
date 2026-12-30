import { breadcrumb } from '../content';
import styles from '../gioi-thieu.module.css';
import { cx } from './cx';
import SiteLink from './SiteLink';

export default function Breadcrumb() {
  return (
    <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
      <div className={cx(styles.container, styles.breadcrumbInner)}>
        <SiteLink className={styles.breadcrumbLink} href={breadcrumb.home.href}>
          {breadcrumb.home.label}
        </SiteLink>
        <span aria-hidden="true" className={styles.breadcrumbSep}>
          /
        </span>
        <span aria-current="page" className={styles.breadcrumbCurrent}>
          {breadcrumb.current}
        </span>
      </div>
    </nav>
  );
}
