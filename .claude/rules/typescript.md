---
description: TypeScript のコーディング規約
---

# TypeScript 規約

## 型定義

- `any` は使用禁止。型が不明な場合は `unknown` を使い、型ガードで絞り込む。
- オブジェクト型はインターフェース（`interface`）を優先し、ユニオン型など合成が必要な場合のみ `type` を使う。
- 戻り値の型は推論できる場合でも、公開関数（`export`）には明示する。

## Express 5 のルートパラメータ

`req.params` の型は `string | string[]` になるため、ルートハンドラーには必ずパラメータジェネリックを指定する。

```ts
// NG
router.get("/:id", (req: Request, res: Response) => {
  store.getById(req.params.id); // 型エラー
});

// OK
type IdParam = { id: string };
router.get("/:id", (req: Request<IdParam>, res: Response) => {
  store.getById(req.params.id);
});
```

## 共有型の同期

`Task` / `CreateTaskDto` / `UpdateTaskDto` は以下の2ファイルに重複定義されている。
どちらかを変更したら必ず両方を更新すること。

- `backend/src/types.ts`
- `frontend/types/task.ts`
