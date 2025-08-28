import dayjs from "dayjs";
import XLSX from "xlsx";
import type { Ware, WareDTO } from "@/intercept/result.type";

// 提取所需要的字段
function wareListDTO(wareList: Ware[]): WareDTO[] {
	return wareList.map((value) => {
		return {
			wareId: value.wareId,
			wareName: value.wareName,
			price: value.price,
			startTime: dayjs(value.startTime).format("YYYY-MM-DD HH:mm:ss"),
		};
	});
}
// 商品名称 商品编号 含税价 开始时间
function wareListJTS(wareList: WareDTO[]) {
	const ws = XLSX.utils.json_to_sheet(wareList, {
		header: ["wareId", "wareName", "price", "startTime"],
	});
	// 修改表头显示
	ws["A1"].v = "商品编号";
	ws["B1"].v = "商品名称";
	ws["C1"].v = "含税价";
	ws["D1"].v = "开始时间";

	// 创建工作簿
	const wb = XLSX.utils.book_new();
	XLSX.utils.book_append_sheet(wb, ws, "Sheet1");

	XLSX.writeFile(wb, `商品数据表_${dayjs(Date.now()).format("MMDDmm")}.xlsx`);
}
export { wareListDTO, wareListJTS };
