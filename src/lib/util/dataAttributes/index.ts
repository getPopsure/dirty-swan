export type DataAttributes = {
  [key: `data-${string}`]: string | undefined;
};

export const pickDataAttributes = (props: object): DataAttributes =>
  Object.entries(props).reduce<DataAttributes>((attributes, [key, value]) => {
    if (key.startsWith('data-')) {
      attributes[key as keyof DataAttributes] = value;
    }

    return attributes;
  }, {});
