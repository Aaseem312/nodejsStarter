import * as homeDb from './homeDb';

export const getHomeData = async () => {
    const [banners, categories] = await Promise.all([
        homeDb.getHomeBanners(),
        homeDb.getCategories()
    ]);

    return {
        container: {banners, categories}
    };
};