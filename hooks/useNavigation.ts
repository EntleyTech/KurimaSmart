
import { useState, useCallback } from 'react';
import { PageID } from '../types';

export const useNavigation = (initialPage: PageID = 'home-page') => {
    const [navigationStack, setNavigationStack] = useState<PageID[]>([initialPage]);

    const navigateTo = useCallback((pageId: PageID) => {
        setNavigationStack(stack => [...stack, pageId]);
    }, []);

    const goBack = useCallback(() => {
        setNavigationStack(stack => {
            if (stack.length > 1) {
                return stack.slice(0, -1);
            }
            return stack;
        });
    }, []);

    const currentPage = navigationStack[navigationStack.length - 1];

    return {
        currentPage,
        navigationStack,
        navigateTo,
        goBack
    };
};
