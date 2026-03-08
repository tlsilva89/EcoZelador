using Microsoft.EntityFrameworkCore;
using EcoZelador.Api.Domain.Entities;

namespace EcoZelador.Api.Infrastructure.Data;

public class EcoContext(DbContextOptions<EcoContext> options) : DbContext(options)
{
    public DbSet<Ocorrencia> Ocorrencias => Set<Ocorrencia>();
    public DbSet<Usuario> Usuarios => Set<Usuario>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Ocorrencia>(entity => {
            entity.HasKey(e => e.Id);
            entity.Property(e => e.Localizacao).HasColumnType("POINT").IsRequired();
            entity.HasIndex(e => e.Localizacao).IsSpatial();
        });

        modelBuilder.Entity<Usuario>(entity => {
            entity.HasKey(e => e.Id);
            entity.HasIndex(e => e.Email).IsUnique();
        });
    }
}