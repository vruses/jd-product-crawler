export type ResultType = {
	authCode: unknown;
	code: unknown;
	data: {
		code: string;
		data: Ware[];
		message: string;
		messageMap: unknown;
		recordCount: number;
		success: boolean;
	};
	message: unknown;
	redirectUrl: unknown;
	success: boolean;
};
// 商品数据关键字段
export type Ware = {
	wareId: string;
	wareName: string;
	price: number;
	startTime: number;
};
export type WareDTO = Omit<Ware, "startTime"> & { startTime: string };
