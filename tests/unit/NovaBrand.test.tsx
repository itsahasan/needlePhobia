import { render } from '@testing-library/react-native';

import { NovaBrand } from '../../src/features/nova-game/components/NovaBrand';

describe('NovaBrand', () => {
  it('renders the NOVA wordmark with accessibility label', async () => {
    const { getByLabelText, getByText } = await render(<NovaBrand />);

    expect(getByLabelText('NOVA')).toBeTruthy();
    expect(getByText('NOVA')).toBeTruthy();
  });
});
