from datetime import datetime
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter


OUT = Path(__file__).parents[1] / "data" / "小红书笔记数据台账.xlsx"
COLLECTED_AT = datetime(2026, 6, 22, 10, 22)

own_rows = [
    ["自有", "5道题，看你该换工作，还是换一种活法", datetime(2026, 6, 22, 9, 26), 244, 31, 1, 0, 1],
    ["自有", "5道题，看看你适不适合现在辞职", datetime(2026, 6, 21, 14, 28), 6801, 1534, 34, 10, 8],
    ["自有", "5道题，测出工作在耗你什么", datetime(2026, 6, 21, 10, 41), 239, 49, 2, 1, 1],
    ["自有", "5道题，看你为什么总想辞职", datetime(2026, 6, 20, 21, 54), 124, 30, 2, 0, 0],
]

benchmark_rows = [
    [
        "白糖的答案书",
        "5590041581",
        "离职念头背后，你真正想结束的是什么？",
        "3天前",
        388,
        188,
        4486,
        "https://www.xiaohongshu.com/explore/6a3400dd0000000011018d96",
        "公开笔记详情",
    ],
    ["白糖的答案书", "5590041581", "该留大城市还是回老家？测一测", "", 7, "", "", "", "公开主页未展示收藏/评论"],
    ["白糖的答案书", "5590041581", "你更适合上班，还是自己干？", "", 6, "", "", "", "公开主页未展示收藏/评论"],
    ["白糖的答案书", "5590041581", "换工作还是换活法，你该怎么选？", "", 3, "", "", "", "公开主页未展示收藏/评论"],
]


def style_sheet(ws, widths):
    ws.freeze_panes = "A2"
    ws.auto_filter.ref = ws.dimensions
    for cell in ws[1]:
        cell.font = Font(name="Arial", bold=True, color="FFFFFF")
        cell.fill = PatternFill("solid", fgColor="C7374F")
        cell.alignment = Alignment(horizontal="center", vertical="center")
    for row in ws.iter_rows(min_row=2):
        for cell in row:
            cell.font = Font(name="Arial", size=10)
            cell.alignment = Alignment(vertical="top", wrap_text=True)
    for idx, width in enumerate(widths, 1):
        ws.column_dimensions[get_column_letter(idx)].width = width
    ws.row_dimensions[1].height = 28


def main():
    OUT.parent.mkdir(parents=True, exist_ok=True)
    wb = Workbook()

    own = wb.active
    own.title = "自有笔记"
    own.append(["数据类型", "标题", "发布时间", "观看量", "点赞", "评论", "收藏", "分享", "采集时间", "数据来源"])
    for row in own_rows:
        own.append(row + [COLLECTED_AT, "小红书创作服务平台-笔记管理"])
    for row in own.iter_rows(min_row=2, min_col=3, max_col=3):
        row[0].number_format = "yyyy-mm-dd hh:mm"
    for row in own.iter_rows(min_row=2, min_col=9, max_col=9):
        row[0].number_format = "yyyy-mm-dd hh:mm"
    style_sheet(own, [12, 38, 20, 12, 10, 10, 10, 10, 20, 32])

    benchmark = wb.create_sheet("对标笔记")
    benchmark.append(["账号", "小红书号", "标题", "公开发布时间", "点赞", "收藏", "评论", "笔记链接", "备注", "采集时间"])
    for row in benchmark_rows:
        benchmark.append(row + [COLLECTED_AT])
    for row in benchmark.iter_rows(min_row=2, min_col=10, max_col=10):
        row[0].number_format = "yyyy-mm-dd hh:mm"
    style_sheet(benchmark, [18, 16, 40, 16, 10, 10, 10, 52, 28, 20])

    account = wb.create_sheet("对标账号")
    account.append(["账号", "小红书号", "IP属地", "关注", "粉丝", "获赞与收藏", "公开笔记数", "采集时间"])
    account.append(["白糖的答案书", "5590041581", "浙江", "10+", "10+", "1千+", 4, COLLECTED_AT])
    account["H2"].number_format = "yyyy-mm-dd hh:mm"
    style_sheet(account, [18, 16, 12, 10, 10, 16, 14, 20])

    note = wb.create_sheet("采集说明")
    note.append(["项目", "说明"])
    note.append(["采集原则", "仅记录本次采集时页面公开或后台明确展示的数据，不推测缺失值。"])
    note.append(["自有数据字段", "创作平台笔记管理页依次展示：观看量、点赞、评论、收藏、分享。"])
    note.append(["对标缺失值", "对标账号其余三篇主页只展示点赞数，收藏和评论暂留空。"])
    note.append(["采集时间", COLLECTED_AT])
    note["B5"].number_format = "yyyy-mm-dd hh:mm"
    style_sheet(note, [18, 90])

    wb.save(OUT)
    print(OUT)


if __name__ == "__main__":
    main()
