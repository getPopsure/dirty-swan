import { useEffect, useRef, useState } from 'react';
import styles from './style.module.scss';

interface TitleWithSubtitle {
  title: string;
  subtitle: string;
}

export type SegmentedControlVariant = 'default' | 'slim';

export interface SegmentedControlProps {
  className?: string;
  values: Array<TitleWithSubtitle> | Array<string>;
  selectedIndex: number;
  onChange: (selectedIndex: number) => void;
  variant?: SegmentedControlVariant;
}

const getDimensions = (
  variant: SegmentedControlVariant,
  hasSubtitle: boolean
) => {
  if (variant === 'slim') {
    return { height: 38, chipTop: 3, chipHeight: 32 };
  }

  if (hasSubtitle) {
    return { height: 66, chipTop: 8, chipHeight: 50 };
  }

  return { height: 48, chipTop: 8, chipHeight: 32 };
};

const SegmentedControl = ({
  className = '',
  values,
  selectedIndex,
  onChange,
  variant = 'default',
}: SegmentedControlProps) => {
  const [selectedChipBackgroundWidthLeft, setSelectedChipBackgroundWidthLeft] =
    useState<{
      left: number;
      width: number;
    }>({ left: 0, width: 0 });
  const chipContainer = useRef<HTMLDivElement | null>(null);
  const isSlim = variant === 'slim';
  const { height, chipTop, chipHeight } = getDimensions(
    variant,
    typeof values[0] !== 'string'
  );

  useEffect(() => {
    const selectedChip = chipContainer.current?.children[
      selectedIndex
    ] as HTMLDivElement;
    const left = selectedChip.offsetLeft;
    const width = selectedChip.offsetWidth;
    setSelectedChipBackgroundWidthLeft({ left, width });
  }, [selectedIndex]);

  return (
    <div className={className}>
      <div
        className={`${styles['background-container']} ${
          isSlim ? styles['background-container--slim'] : ''
        }`}
      >
        <div
          ref={chipContainer}
          className={styles['chip-container']}
          style={{ height: `${height}px` }}
        >
          {values.map((value: TitleWithSubtitle | string, index: number) => {
            const selectedColor = selectedIndex === index ? 'tc-white' : 'tc-neutral-900';

            return (
              <div
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.code === 'Space') {
                    onChange(index);
                  }
                }}
                onClick={() => {
                  onChange(index);
                }}
                className={`${styles.chip} ${isSlim ? styles['chip--slim'] : ''}`}
                key={typeof value === 'string' ? value : value.title}
              >
                {isSlim && (
                  <div
                    className={`p-p fw-bold ta-center ${selectedColor} ${styles['text-color']}`}
                  >
                    {typeof value === 'string' ? value : value.title}
                    {typeof value !== 'string' && value.subtitle && (
                      <span
                        className={`fw-normal ml4 ${styles['slim-subtitle']}`}
                      >
                        {value.subtitle}
                      </span>
                    )}
                  </div>
                )}
                {!isSlim && typeof value === 'string' && (
                  <div
                    className={`p-h4 ta-center ${selectedColor} ${styles['text-color']}`}
                  >
                    {value}
                  </div>
                )}
                {!isSlim && typeof value !== 'string' && (
                  <>
                    <div
                      className={`p-h4 ta-center ${selectedColor} ${styles['text-color']}`}
                    >
                      {value.title}
                    </div>
                    <div
                      className={`p-p--small ta-center ${selectedColor} ${styles['text-color']}`}
                    >
                      {value.subtitle}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
        <div
          className={styles['select-chip-background']}
          style={{
            width: `${selectedChipBackgroundWidthLeft.width}px`,
            height: `${chipHeight}px`,
            top: `${chipTop}px`,
            left: `${selectedChipBackgroundWidthLeft.left}px`,
          }}
        />
      </div>
    </div>
  );
};

export { SegmentedControl };
