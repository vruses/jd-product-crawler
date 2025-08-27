function changePageSize() {
	//@ts-ignore 修改单页数量触发第一页请求
	document.querySelectorAll(".ant-select-item-option-content")[3].click();
}
function changePageNumber() {
	// @ts-ignore 切换页码
	document.querySelectorAll("button.ant-pagination-item-link")[1].click();
}

export { changePageNumber, changePageSize };
