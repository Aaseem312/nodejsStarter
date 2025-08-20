import Banner from "../../models/Banner";
import Category from "../../models/Category";

export const getHomeBanners = async () => {
    return await Banner.findAll({
        where: { status: 'active' },
        attributes: ['image']
    });
};
export const getCategories = async () => {
    return await Category.findAll({
        where: { status: 'active' },
        attributes: [
            ['id', 'id'],
            ['category_name', 'name'],
            ['category_image', 'image']
        ],
    });
};