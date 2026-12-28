import { navItems } from '../data/nav';

type Props = {
  /** 実行時の都合で表示できない項目のセクションid（例: RSS取得に失敗した 'ss-interests'） */
  hiddenIds?: readonly string[];
};

// ページ内ナビゲーションのスタイルを適用する
export function InPageNav({ hiddenIds = [] }: Props) {
  return (
    <nav className="in-pgage">
      <div className="inner">
        <ul>
          {navItems
            .filter((item) => !hiddenIds.includes(item.id))
            .map((item) => (
              <li key={item.id} hidden={item.hidden}>
                <a href={`#${item.id}`}>{item.label}</a>
              </li>
            ))}
        </ul>
      </div>
    </nav>
  );
}
