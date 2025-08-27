import type { ResultType } from "@/intercept/result.type";
import observer from "@/task/observer";
import ajaxHooker, { type XhrResponse } from "@/utils/ajaxHooker";

ajaxHooker.hook((request) => {
	// type为ajax
	if (request.url.includes("/api/itemExtend/purchasePrice/querySkuPriceList")) {
		request.response = (res: XhrResponse) => {
			if (!res.responseText) return;
			const response = JSON.parse(res.responseText) as ResultType;
			observer.notify("skuList", response.data.data);
		};
	}
});
