package config

import (
	"os"
	"strings"

	"github.com/joho/godotenv"
)

type Config struct {
	DatabaseURL         string
	DatabaseURLUnpooled string
	Port                string
}

func Load() Config {
	_ = godotenv.Load(".env.local", ".env")

	databaseURL := strings.TrimSpace(os.Getenv("DATABASE_URL"))
	databaseURLUnpooled := strings.TrimSpace(os.Getenv("DATABASE_URL_UNPOOLED"))
	if databaseURLUnpooled == "" {
		databaseURLUnpooled = databaseURL
	}

	port := strings.TrimSpace(os.Getenv("PORT"))
	if port == "" {
		port = "3002"
	}

	return Config{
		DatabaseURL:         databaseURL,
		DatabaseURLUnpooled: databaseURLUnpooled,
		Port:                port,
	}
}
