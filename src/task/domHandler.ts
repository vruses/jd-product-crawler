function changePageSize() {
	try {
		//@ts-ignore 刷新触发第一页请求
		document.querySelector('button[type="submit"]').click();
	} catch {}
}
function changePageNumber() {
	const btn = document.querySelectorAll("button.ant-pagination-item-link")[1];
	// @ts-ignore 切换页码
	btn.click();
	// @ts-ignore 页面获取完毕终止
	if (btn.disabled) {
		throw new Error("数据获取完毕");
	}
}

export { changePageNumber, changePageSize };
