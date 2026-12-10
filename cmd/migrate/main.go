package main

import (
	"context"
	"log"
	"os"
	"time"

	"github.com/jackc/pgx/v5"

	"github.com/DavidK4leido5/relay-event-driven/internal/config"
)

func main() {
	cfg := config.Load()
	url := cfg.DatabaseURLUnpooled
	if url == "" {
		log.Fatal("DATABASE_URL_UNPOOLED or DATABASE_URL is required")
	}

	sqlBytes, err := os.ReadFile("db/schema.sql")
	if err != nil {
		log.Fatalf("read schema: %v", err)
	}

	ctx, cancel := context.WithTimeout(context.Background(), 30*time.Second)
	defer cancel()

	conn, err := pgx.Connect(ctx, url)
	if err != nil {
		log.Fatalf("connect database: %v", err)
	}
	defer conn.Close(ctx)

	if _, err := conn.Exec(ctx, string(sqlBytes)); err != nil {
		log.Fatalf("apply schema: %v", err)
	}
	log.Printf("relay schema migrated")
}
