const matrix = require('../matrix');

jest.mock('../matrix', () => {
    return jest.fn().mockImplementation(() => ({
        get_matrix: jest.fn(),
        get_rows: jest.fn(),
        get_cols: jest.fn(),
        get: jest.fn(),
        set: jest.fn(),
        exists_zero_row: jest.fn(),
        exists_wrong_row: jest.fn(),
        swap_with_nonzero_row: jest.fn(),
    }));
});

describe('Мок класу Matrix', () => {

    test('Метод get_matrix повертає задану матрицю', () => {
        const m = new matrix();
        m.get_matrix.mockReturnValue([[1, 2], [3, 4]]);

        const res = m.get_matrix(2);

        expect(m.get_matrix).toHaveBeenCalledWith(2);
        expect(res).toEqual([[1, 2], [3, 4]]);
    });

    test('Метод get повертає правильне значення', () => {
        const m = new matrix();
        m.get.mockReturnValue(9);

        const result = m.get(0, 1);

        expect(m.get).toHaveBeenCalledWith(0, 1);
        expect(result).toBe(9);
    });

    test('Метод set викликається з правильними параметрами', () => {
        const m = new matrix();

        m.set(1, 2, 10);

        expect(m.set).toHaveBeenCalledWith(1, 2, 10);
    });

    test('Метод exists_zero_row повертає true', () => {
        const m = new matrix();
        m.exists_zero_row.mockReturnValue(true);

        const result = m.exists_zero_row();

        expect(result).toBe(true);
    });

    test('Метод exists_wrong_row повертає false', () => {
        const m = new matrix();
        m.exists_wrong_row.mockReturnValue(false);

        const result = m.exists_wrong_row();

        expect(result).toBe(false);
    });

});