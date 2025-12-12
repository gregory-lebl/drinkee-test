## Test technique Drinkee

### Run

```sh
docker compose up --build --detach
```

### Endpoints
#### Events
```sh
curl http://localhost:3000/events
```
#### Stats
```sh
curl 'http://localhost:3000/stats/summary'
```

### Front
```
http://localhost:5173/
```