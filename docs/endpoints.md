# API Endpoints

Documentation de tous les endpoints disponibles.

## Base URL

```text
http://localhost:3000
```

## Endpoints

### 1. GET /food

Récupère tous les aliments du frigo.

```bash
curl http://localhost:3000/food
```

---

### 2. GET /food/:id

Récupère un aliment par son ID.

```bash
curl http://localhost:3000/food/1
```

| Param | Type   | Description     |
| ----- | ------ | --------------- |
| id    | number | ID de l'aliment |

---

### 3. POST /food

Crée un nouvel aliment.

```bash
curl -X POST http://localhost:3000/food \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Pommes",
    "quantity": 5,
    "unit": "kilogram",
    "peremption": "2024-12-31"
  }'
```

**Body requis:**

| Champ      | Type   | Description                              |
| ---------- | ------ | ---------------------------------------- |
| name       | string | Nom de l'aliment                         |
| quantity   | number | Quantité                                 |
| unit       | enum   | kilogram, gram, liter, milliliter, piece |
| peremption | string | Date ISO 8601 (YYYY-MM-DD)               |

---

### 4. PATCH /food/:id

Met à jour un aliment (mise à jour partielle).

```bash
curl -X PATCH http://localhost:3000/food/1 \
  -H "Content-Type: application/json" \
  -d '{"quantity": 3}'
```

| Param | Type   | Description     |
| ----- | ------ | --------------- |
| id    | number | ID de l'aliment |

**Body (tous optionnels):**

| Champ      | Type   | Description                              |
| ---------- | ------ | ---------------------------------------- |
| name       | string | Nom de l'aliment                         |
| quantity   | number | Quantité                                 |
| unit       | enum   | kilogram, gram, liter, milliliter, piece |
| peremption | string | Date ISO 8601 (YYYY-MM-DD)               |

---

### 5. DELETE /food/:id

Supprime un aliment.

```bash
curl -X DELETE http://localhost:3000/food/1
```

| Param | Type   | Description     |
| ----- | ------ | --------------- |
| id    | number | ID de l'aliment |

---

## Swagger/OpenAPI

Documentation interactive:

```text
http://localhost:3000/api/docs
```
