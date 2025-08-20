import * as homeController from '../modules/home/homeController';

export default (router: any) => {
    router.get('/getHomeData', homeController.getHomeData);
};