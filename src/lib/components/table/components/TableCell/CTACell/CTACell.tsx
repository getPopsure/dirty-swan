import classNames from 'classnames';
import { ReactNode } from 'react';

import styles from './CTACell.module.scss';
import { IconRenderer } from '../../IconRenderer/IconRenderer';
import { Button } from '../../../../button';
import {
  DataAttributes,
  pickDataAttributes,
} from '../../../../../util/dataAttributes';

export type CTACellProps = {
  title: ReactNode;
  price?: ReactNode;
  icon?: ReactNode;
  imageComponent?: (args: any) => JSX.Element;
  buttonCaption?: ReactNode;
  grey?: boolean;
  narrow?: boolean;
  centered?: boolean;
  href: string;
  className?: string;
  dataTestId?: string;
  onClick?: () => void;
} & DataAttributes;

export const CTACell = ({
  title,
  price,
  icon,
  grey,
  narrow,
  centered,
  href,
  buttonCaption,
  imageComponent,
  className,
  dataTestId,
  onClick,
  ...rest
}: CTACellProps) => {
  const renderedIcon = (
    <IconRenderer icon={icon} imageComponent={imageComponent} />
  );

  return (
    <div
      className={classNames(className, 'ta-left', {
        'd-flex fd-column ai-center': centered,
      })}
      data-testid={dataTestId}
    >
      <div className="d-flex ai-center gap8">
        {renderedIcon}
        <p className="p-h3">
          {title}
          {price && <span className="tc-purple-600"> {price}</span>}
        </p>
      </div>

      <Button
        {...onClick ? { onClick } : {
          as: 'a',
          href: href,
          target: '_blank',
          rel: 'noopener noreferrer',
        }}
        {...pickDataAttributes(rest)}
        className={classNames('mt16 w100', styles.button, {
          'p-btn--primary': !grey,
          'p-btn--secondary-grey': grey,
          [styles.narrow]: narrow,
        })}
      >
        {buttonCaption}
      </Button>
    </div>
  );
};
