import type { Ware, WareDTO } from "@/intercept/result.type";
import { wareListDTO, wareListJTS } from "@/task/dataHandler";
import { changePageNumber, changePageSize } from "@/task/domHandler";
import observer from "@/task/observer";
import { isActive } from "@/store/settingStore";

const skuList: WareDTO[] = [];
function startTask() {
	// 订阅数据流
	observer.subscribe("skuList", callback);
	changePageSize();
}
function stopTask() {
	// 取消订阅
	observer.unsubscribe("skuList", callback);
	// 导出excel表
	wareListJTS(skuList);
	skuList.length = 0;
}
function callback(data: Ware[]) {
	// 读取完尝试获取下一页数据
	skuList.push(...wareListDTO(data));

	setTimeout(() => {
		try {
			changePageNumber();
		} catch (error) {
			console.log(error);
			isActive.value = false;
		}
	}, 5000);
}
export { startTask, stopTask };
