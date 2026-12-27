#[derive(Clone, Copy, Debug, Default, PartialEq, Eq, Hash)]
pub struct Rect {
    pub x: i32,
    pub y: i32,
    pub w: i32,
    pub h: i32,
}

impl Rect {
    pub const fn new(x: i32, y: i32, w: i32, h: i32) -> Rect {
        Rect { x, y, w, h }
    }

    pub const fn right(self) -> i32 {
        self.x + self.w
    }

    pub const fn bottom(self) -> i32 {
        self.y + self.h
    }

    pub const fn offset(self, dx: i32, dy: i32) -> Rect {
        Rect::new(self.x + dx, self.y + dy, self.w, self.h)
    }

    pub const fn is_empty(self) -> bool {
        self.w <= 0 || self.h <= 0
    }

    pub const fn intersects(self, other: Rect) -> bool {
        !self.is_empty()
            && !other.is_empty()
            && self.x < other.right()
            && other.x < self.right()
            && self.y < other.bottom()
            && other.y < self.bottom()
    }

    pub const fn contains(self, other: Rect) -> bool {
        other.x >= self.x
            && other.y >= self.y
            && other.right() <= self.right()
            && other.bottom() <= self.bottom()
    }

    pub const fn contains_point(self, x: i32, y: i32) -> bool {
        x >= self.x && y >= self.y && x < self.right() && y < self.bottom()
    }
}

pub const MIN_WIDTH: i32 = 1040;
pub const MIN_HEIGHT: i32 = 700;
pub const BASE_CLIENT_WIDTH: i32 = 1160;
pub const BASE_CLIENT_HEIGHT: i32 = 840;
pub const MIN_WINDOW_WIDTH: i32 = 640;
pub const MIN_WINDOW_HEIGHT: i32 = 480;

pub fn dpi_scale(dpi: u32) -> f32 {
    dpi as f32 / 96.0
}

pub fn d(scale: f32, value: i32) -> i32 {
    f64::from(value as f32 * scale).round_ties_even() as i32
}

pub fn content_size(
    scale: f32,
    client_w: i32,
    client_h: i32,
    bar_w: i32,
    bar_h: i32,
) -> (i32, i32) {
    let width = ((client_w - bar_w) as f32 / scale) as i32;
    let height = ((client_h - bar_h) as f32 / scale) as i32;
    (width.max(MIN_WIDTH), height.max(MIN_HEIGHT))
}

#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub struct Viewport {
    pub width: i32,
    pub height: i32,
    pub content_w: i32,
    pub content_h: i32,
    pub client_w: i32,
    pub client_h: i32,
    pub horizontal: bool,
    pub vertical: bool,
}

impl Viewport {
    pub fn max_scroll(self) -> (i32, i32) {
        (
            (self.content_w - self.client_w).max(0),
            (self.content_h - self.client_h).max(0),
        )
    }

    pub fn canvas_size(self) -> (i32, i32) {
        (
            self.content_w.max(self.client_w),
            self.content_h.max(self.client_h),
        )
    }
}

pub fn viewport(scale: f32, full_w: i32, full_h: i32, bar_w: i32, bar_h: i32) -> Viewport {
    viewport_with(scale, full_w, full_h, bar_w, bar_h, &|_, height| {
        d(scale, height)
    })
}

pub fn viewport_with(
    scale: f32,
    full_w: i32,
    full_h: i32,
    bar_w: i32,
    bar_h: i32,
    content_height: &dyn Fn(i32, i32) -> i32,
) -> Viewport {
    let mut horizontal = false;
    let mut vertical = false;
    let mut result = Viewport::default();
    for _ in 0..4 {
        let client_w = full_w - if vertical { bar_w } else { 0 };
        let client_h = full_h - if horizontal { bar_h } else { 0 };
        let (width, height) = content_size(scale, client_w, client_h, bar_w, bar_h);
        let content_w = d(scale, width);
        let content_h = content_height(width, height).max(d(scale, height));
        let need_horizontal = content_w > client_w;
        let need_vertical = content_h > client_h;
        result = Viewport {
            width,
            height,
            content_w,
            content_h,
            client_w: client_w.max(0),
            client_h: client_h.max(0),
            horizontal,
            vertical,
        };
        if need_horizontal == horizontal && need_vertical == vertical {
            break;
        }
        horizontal = need_horizontal;
        vertical = need_vertical;
    }
    result
}

#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub struct Metrics {
    pub input_height: i32,
    pub value_height: i32,
}

#[derive(Clone, Copy, Debug, Default, PartialEq)]
pub struct Layout {
    pub scale: f32,
    pub dimension: usize,
    pub width: i32,
    pub height: i32,
    pub content_w: i32,
    pub content_h: i32,
    pub separator: Rect,
    pub logo: Rect,
    pub brand: Rect,
    pub author: Rect,
    pub intro: Rect,
    pub subtitle: Rect,
    pub entry: Rect,
    pub solution: Rect,
    pub entry_icon: Rect,
    pub entry_title: Rect,
    pub entry_description: Rect,
    pub two: Rect,
    pub three: Rect,
    pub dimension_text: Rect,
    pub grid_label: Rect,
    pub row_numbers: [Rect; 3],
    pub fields: [[Rect; 4]; 3],
    pub editors: [[Rect; 4]; 3],
    pub operators: [[Rect; 3]; 3],
    pub helper: Rect,
    pub graph: Rect,
    pub plot: Rect,
    pub example: Rect,
    pub clear: Rect,
    pub solution_label: Rect,
    pub solution_title: Rect,
    pub solution_description: Rect,
    pub empty_icon: Rect,
    pub empty_title: Rect,
    pub empty_description: Rect,
    pub tiles: [Rect; 3],
    pub tile_names: [Rect; 3],
    pub tile_values: [Rect; 3],
    pub general: Rect,
    pub note: Rect,
    pub copy: Rect,
    pub think: Rect,
    pub footer: Rect,
    pub shortcut: Rect,
    pub preview: Rect,
    pub size_track: Rect,
    pub method_track: Rect,
    pub footer_label: Rect,
    pub method_links: [Rect; 3],
    pub sheet: Rect,
    pub back: Rect,
    pub method_label: Rect,
    pub methods: [Rect; 3],
    pub copy_steps: Rect,
    pub status_icon: Rect,
    pub status: Rect,
    pub sheet_content: Rect,
}

pub const HEADER_LINE: i32 = 70;
pub const SHEET_TOP: i32 = 158;
pub const SHEET_CONTENT_TOP: i32 = 142;
pub const SHEET_PADDING: i32 = 26;
pub const FOOTER_GAP: i32 = 19;
pub const FOOTER_ZONE: i32 = 62;
const METHOD_WIDTHS: [i32; 3] = [132, 104, 146];
const LINK_WIDTHS: [i32; 3] = [96, 64, 108];
pub const TRACK_INSET: i32 = 4;
pub const TRACK_RADIUS: f32 = 13.0;
pub const GRAPH_GAP: i32 = 10;
pub const GRAPH_INSET: i32 = 4;
pub const GRAPH_MIN_HEIGHT: i32 = 56;
pub const CAPTION_GAP: i32 = 16;
pub const CAPTION_WIDTH: i32 = 252;
pub const CARD_BOTTOM: i32 = 22;
pub const ACTION_GAP: i32 = 20;
pub const DIMENSION_WIDTH: i32 = 210;
pub const SUBTITLE_WIDTH: i32 = 424;

#[derive(Clone, Copy, Debug, Default, PartialEq, Eq)]
pub struct Keycap {
    pub key: Rect,
    pub action: Rect,
}

pub fn keycaps(
    container: Rect,
    scale: f32,
    items: &[(&str, &str)],
    measure: &dyn Fn(&str) -> i32,
) -> Vec<Keycap> {
    let padding = d(scale, 7);
    let height = d(scale, 20).min(container.h);
    let inner = d(scale, 6);
    let between = d(scale, 18);
    let mut right = container.right();
    let mut placed = Vec::with_capacity(items.len());
    for (key, action) in items.iter().rev() {
        let action_width = measure(action);
        let action_rect = Rect::new(right - action_width, container.y, action_width, container.h);
        right = action_rect.x - inner;
        let key_width = measure(key) + 2 * padding;
        let key_rect = Rect::new(
            right - key_width,
            container.y + (container.h - height) / 2,
            key_width,
            height,
        );
        right = key_rect.x - between;
        placed.push(Keycap {
            key: key_rect,
            action: action_rect,
        });
    }
    placed.reverse();
    placed
}

pub const PREVIEW_RADIUS: f32 = 12.0;

#[derive(Clone, Debug, Default, PartialEq, Eq)]
pub struct PreviewPlan {
    pub frame: Rect,
    pub lines: Vec<Rect>,
}

pub fn preview_plan(area: Rect, scale: f32, count: usize, line_height: i32) -> PreviewPlan {
    if count == 0 || area.is_empty() {
        return PreviewPlan::default();
    }
    let gap = d(scale, 6);
    let pad_y = d(scale, 14);
    let pad_x = d(scale, 18);
    let count = count as i32;
    let line_height = line_height.max(1);
    let content = count * line_height + (count - 1) * gap;
    let height = (content + 2 * pad_y).min(area.h);
    let frame = Rect::new(area.x, area.y + (area.h - height) / 2, area.w, height);
    let top = frame.y + (height - content).max(0) / 2;
    let lines = (0..count)
        .map(|index| {
            Rect::new(
                frame.x + pad_x,
                top + index * (line_height + gap),
                (frame.w - 2 * pad_x).max(0),
                line_height,
            )
        })
        .collect();
    PreviewPlan { frame, lines }
}

pub fn inflate(rect: Rect, amount: i32) -> Rect {
    Rect::new(
        rect.x - amount,
        rect.y - amount,
        rect.w + 2 * amount,
        rect.h + 2 * amount,
    )
}

pub fn union(first: Rect, second: Rect) -> Rect {
    let x = first.x.min(second.x);
    let y = first.y.min(second.y);
    let right = first.right().max(second.right());
    let bottom = first.bottom().max(second.bottom());
    Rect::new(x, y, right - x, bottom - y)
}

pub const fn field_visible(dimension: usize, row: usize, column: usize) -> bool {
    row < dimension && (column < dimension || column == 3)
}

pub const fn operator_visible(dimension: usize, row: usize, column: usize) -> bool {
    row < dimension && column < dimension
}

pub const fn operator_text(dimension: usize, column: usize) -> &'static str {
    if column + 1 == dimension { "=" } else { "+" }
}

pub const fn suffix(column: usize) -> Option<&'static str> {
    match column {
        0 => Some("x"),
        1 => Some("y"),
        2 => Some("z"),
        _ => None,
    }
}

pub fn field_box(field: Rect) -> (f32, f32, f32, f32) {
    (
        (field.x + 1) as f32,
        (field.y + 1) as f32,
        (field.w - 3) as f32,
        (field.h - 3) as f32,
    )
}

pub fn suffix_rect(field: Rect, scale: f32) -> Rect {
    Rect::new(field.right() - d(scale, 28), field.y, d(scale, 22), field.h)
}

pub fn field_editor(field: Rect, has_suffix: bool, scale: f32, line_height: i32) -> Rect {
    let x = field.x + d(scale, 8);
    let y = field.y + d(scale, 5).max((field.h - line_height) / 2);
    let w = d(scale, 15).max(field.w - d(scale, if has_suffix { 36 } else { 16 }));
    Rect::new(x, y, w, line_height)
}

pub fn compute(scale: f32, width: i32, height: i32, dimension: usize, metrics: Metrics) -> Layout {
    let dimension = dimension.clamp(2, 3);
    let place = |origin: Rect, x: i32, y: i32, w: i32, h: i32| {
        Rect::new(
            origin.x + d(scale, x),
            origin.y + d(scale, y),
            d(scale, w),
            d(scale, h),
        )
    };
    let root = Rect::default();
    let content_w = d(scale, width);
    let content_h = d(scale, height);
    let left = ((width - 84) as f32 * 0.59) as i32;
    let right = width - 84 - left;
    let card_height = height - SHEET_TOP - FOOTER_ZONE;
    let entry = place(root, 32, SHEET_TOP, left, card_height);
    let solution = place(root, 52 + left, SHEET_TOP, right, card_height);
    let separator_left = d(scale, 32);
    let mut layout = Layout {
        scale,
        dimension,
        width,
        height,
        content_w,
        content_h,
        separator: Rect::new(
            separator_left,
            d(scale, HEADER_LINE),
            content_w - d(scale, 32) - separator_left + 1,
            1,
        ),
        logo: place(root, 32, 18, 35, 35),
        brand: place(root, 79, 25, 250, 28),
        author: place(root, width - 344, 14, 312, 42),
        intro: place(root, 22, 82, 460, 56),
        subtitle: place(root, width - 32 - SUBTITLE_WIDTH, 93, SUBTITLE_WIDTH, 48),
        entry,
        solution,
        entry_icon: place(entry, 26, 26, 26, 26),
        entry_title: place(entry, 65, 20, left - 90, 33),
        entry_description: place(entry, 26, 59, left - 52, 25),
        two: place(entry, 26 + TRACK_INSET, 103, 88, 40),
        three: place(entry, 120 + TRACK_INSET, 103, 88, 40),
        dimension_text: place(entry, left - 26 - DIMENSION_WIDTH, 167, DIMENSION_WIDTH, 24),
        grid_label: place(entry, 26, 168, left - 64 - DIMENSION_WIDTH, 22),
        example: place(entry, left - 138 - ACTION_GAP - 155, 102, 155, 42),
        clear: place(entry, left - 138, 102, 112, 42),
        solution_label: place(solution, 26, 26, right - 52, 24),
        solution_title: place(solution, 26, 65, right - 52, 35),
        solution_description: place(solution, 26, 106, right - 52, 52),
        empty_icon: place(solution, (right - 76) / 2, 125, 76, 76),
        empty_title: place(solution, 20, 227, right - 40, 40),
        empty_description: place(solution, 25, 277, right - 50, 64),
        general: place(solution, 26, 170, right - 52, card_height - 286),
        note: place(solution, 26, card_height - 110, right - 52, 38),
        think: place(solution, 26, card_height - 64, (right - 62) / 2, 42),
        copy: place(
            solution,
            36 + (right - 62) / 2,
            card_height - 64,
            right - 62 - (right - 62) / 2,
            42,
        ),
        footer: place(root, 33, height - 43, 470, 25),
        shortcut: place(root, width - 485, height - 43, 450, 25),
        preview: place(solution, 26, 112, right - 52, 104),
        footer_label: place(root, 33, height - 43, 116, 25),
        ..Layout::default()
    };
    layout.example.x = layout.clear.x - d(scale, ACTION_GAP) - layout.example.w;
    layout.size_track = inflate(union(layout.two, layout.three), d(scale, TRACK_INSET));
    let mut link_x = 33 + 116;
    for (index, link_width) in LINK_WIDTHS.into_iter().enumerate() {
        layout.method_links[index] = place(root, link_x, height - 45, link_width, 28);
        link_x += link_width + 4;
    }
    let columns = dimension as i32;
    let field_width = (left - 26 - 26 - 29 - columns * 26) / (columns + 1);
    for row in 0..3 {
        let y = 194 + row as i32 * 50;
        layout.row_numbers[row] = place(entry, 26, y + 14, 25, 25);
        let mut x = 55;
        for column in 0..dimension {
            layout.fields[row][column] = place(entry, x, y, field_width, 46);
            x += field_width;
            layout.operators[row][column] = place(entry, x + 2, y, 22, 46);
            x += 26;
        }
        layout.fields[row][3] = place(entry, x, y, field_width, 46);
        for column in 0..4 {
            let field = layout.fields[row][column];
            if !field.is_empty() {
                layout.editors[row][column] =
                    field_editor(field, suffix(column).is_some(), scale, metrics.input_height);
            }
        }
    }
    for index in 0..3 {
        let tile = place(solution, 26, 168 + index as i32 * 62, right - 52, 58);
        layout.tiles[index] = tile;
        layout.tile_names[index] = place(tile, 18, 17, 35, 36);
        layout.tile_values[index] = Rect::new(
            tile.x + d(scale, 68),
            tile.y + d(scale, 7),
            d(scale, right - 140),
            metrics.value_height,
        );
    }
    layout.note.y = layout.note.y.max(layout.tiles[2].bottom());
    let rows_bottom = 194 + 50 * (dimension as i32 - 1) + 46;
    let band_top = rows_bottom + GRAPH_GAP;
    let band = card_height - CARD_BOTTOM - band_top;
    if band >= GRAPH_MIN_HEIGHT {
        let plot_width = ((band - 2 * GRAPH_INSET) * 21 / 10)
            .min(left - 52 - GRAPH_INSET - 2 * CAPTION_GAP - CAPTION_WIDTH);
        let graph = place(entry, 26, band_top, left - 52, band);
        let inset = d(scale, GRAPH_INSET);
        let plot = Rect::new(
            graph.x + inset,
            graph.y + inset,
            d(scale, plot_width),
            graph.h - 2 * inset,
        );
        let gap = d(scale, CAPTION_GAP);
        let caption_x = plot.right() + gap;
        layout.graph = graph;
        layout.plot = plot;
        layout.helper = Rect::new(caption_x, plot.y, graph.right() - gap - caption_x, plot.h);
    } else {
        let top = rows_bottom + 4;
        layout.helper = place(entry, 26, top, left - 52, card_height - CARD_BOTTOM - top);
    }
    let sheet = place(root, 32, SHEET_TOP, width - 64, card_height);
    layout.sheet = sheet;
    layout.back = place(sheet, SHEET_PADDING, 24, 118, 42);
    layout.method_label = place(sheet, SHEET_PADDING + 146, 24, 74, 42);
    let mut x = SHEET_PADDING + 146 + 80;
    for (index, method_width) in METHOD_WIDTHS.into_iter().enumerate() {
        layout.methods[index] = place(sheet, x, 24, method_width, 42);
        x += method_width + 6;
    }
    layout.method_track = inflate(
        union(layout.methods[0], layout.methods[2]),
        d(scale, TRACK_INSET),
    );
    layout.copy_steps = place(sheet, width - 64 - SHEET_PADDING - 172, 24, 172, 42);
    layout.status_icon = place(sheet, SHEET_PADDING, 94, 26, 26);
    layout.status = place(
        sheet,
        SHEET_PADDING + 39,
        88,
        width - 64 - 2 * SHEET_PADDING - 39,
        33,
    );
    layout.sheet_content = place(
        sheet,
        SHEET_PADDING,
        SHEET_CONTENT_TOP,
        width - 64 - 2 * SHEET_PADDING,
        0,
    );
    layout
}

impl Layout {
    pub fn with_sheet_bottom(mut self, content_bottom: i32) -> Layout {
        let scale = self.scale;
        let bottom = (content_bottom + d(scale, SHEET_PADDING)).max(self.sheet.bottom());
        self.sheet.h = bottom - self.sheet.y;
        let footer_y = bottom + d(scale, FOOTER_GAP);
        self.footer.y = footer_y;
        self.shortcut.y = footer_y;
        self.content_h = self.content_h.max(bottom + d(scale, FOOTER_ZONE));
        self
    }
}
