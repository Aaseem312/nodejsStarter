import * as homeService from './homeService';

/**
 * Controller for home page data
 * Fetches and returns all necessary data for the home page including banners, categories, and featured products
 */
export const getHomeData = async (req: Req, res: Res) => {
  try {
    const getHomeData = await homeService.getHomeData();
    return res.success(getHomeData, 'Data successfully Fetched');
  } catch (err) {
    return res.error('Failed to fetch users', 500, [err]);
  }
};