import React from 'react';
import { render, screen } from '@testing-library/react';
import OrderItemContent from './OrderItemContent';
import { CardmarketOrder, OrderItem } from '../../../api/generated/Schemas';

const baseOrder: CardmarketOrder = {
    customer: { user_name: 'fakeBuyer', is_professional: false },
    order_id: 42,
    payment_date: '2026-03-02',
    article_count: 2,
    merchandise_value: 24,
    shipment_cost: 1.25,
    total_value: 25.25,
    commission: 1.2,
    currency: 'EUR',
};

const versionedItem: OrderItem = {
    count: 1,
    condition: 'NM',
    price: 19,
    language: 'English',
    card: {
        id: 2,
        konamiSet: 'Rarity Collection 5',
        konamiNumber: '080',
        version: 'V.7',
        product_name: 'Dominus Impulse',
        name: 'Dominus Impulse',
        rarity: 'Collectors Rare',
        product_id: 881240,
    },
};

const plainItem: OrderItem = {
    count: 2,
    condition: 'NM',
    price: 0.25,
    language: 'German',
    card: {
        id: 3,
        konamiSet: 'Rage of the Abyss',
        konamiNumber: '012',
        version: null,
        product_name: 'Goblin Bikers Gone Wild',
        name: 'Goblin-Biker spielen verrückt',
        rarity: 'Super Rare',
        product_id: 790421,
    },
};

describe('OrderItemContent', () => {
    it('shows version, rarity and language of each item', () => {
        render(<OrderItemContent cardmarketOrder={{ ...baseOrder, orderItems: [versionedItem] }} />);

        expect(
            screen.getByText('1x Dominus Impulse - (Rarity Collection 5) - 080 - V.7 - Collectors Rare - English - 19 EUR')
        ).toBeInTheDocument();
    });

    it('leaves out the version when the card has none', () => {
        render(<OrderItemContent cardmarketOrder={{ ...baseOrder, orderItems: [plainItem] }} />);

        expect(
            screen.getByText('2x Goblin-Biker spielen verrückt - (Rage of the Abyss) - 012 - Super Rare - German - 0.25 EUR')
        ).toBeInTheDocument();
    });
});
