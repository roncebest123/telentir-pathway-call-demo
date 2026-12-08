import React from 'react';
import { render } from '@testing-library/react';
import PathwaySelector from '../components/PathwaySelector';

describe('PathwaySelector', () => {
    it('renders without crashing', () => {
        render(<PathwaySelector />);
    });
});