import { PlaneIcon } from '../../../../icon';
import { CTACell } from './CTACell';

const story = {
  title: 'JSX/Table/Cells',
  component: CTACell,
  argTypes: {
    'data-track-id': {
      description:
        'Any `data-*` attribute is applied to the button. `dataTestId` stays on the wrapper.',
    },
  },
  args: {
    title: 'BARMER',
    price: '€277',
    icon: <PlaneIcon size={24} noMargin />,
    buttonCaption: 'Get covered',
    grey: false,
    narrow: false,
    'data-track-id': 'plan-table-barmer',
  },
};

export const CTACellStory = {
  render: ({
    title,
    price,
    icon,
    buttonCaption,
    grey,
    narrow,
    'data-track-id': dataTrackId,
  }: React.ComponentProps<typeof CTACell>) => (
    <div className="p48 d-flex fd-column gap16 bg-white">
      <CTACell
        title={title}
        price={price}
        icon={icon}
        buttonCaption={buttonCaption}
        href=""
        grey={grey}
        narrow={narrow}
        data-track-id={dataTrackId}
      />
    </div>
  ),

  name: 'CTACell',
};

export default story;
