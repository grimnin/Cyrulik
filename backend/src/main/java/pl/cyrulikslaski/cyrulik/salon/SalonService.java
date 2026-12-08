package pl.cyrulikslaski.cyrulik.salon;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

import java.math.BigDecimal;

@Entity
@Table(name = "salon_service")
public class SalonService {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "category_id", nullable = false)
    private SalonServiceCategory category;

    @Column(nullable = false, length = 160)
    private String name;

    @Column(columnDefinition = "text")
    private String description;

    @Column(precision = 10, scale = 2)
    private BigDecimal pricePln;

    @Column(nullable = false)
    private int displayOrder;

    protected SalonService() {
    }

    public SalonService(SalonServiceCategory category, String name, String description, BigDecimal pricePln, int displayOrder) {
        this.category = category;
        this.name = name;
        this.description = description;
        this.pricePln = pricePln;
        this.displayOrder = displayOrder;
    }

    public Long getId() {
        return id;
    }

    public SalonServiceCategory getCategory() {
        return category;
    }

    public String getName() {
        return name;
    }

    public String getDescription() {
        return description;
    }

    public BigDecimal getPricePln() {
        return pricePln;
    }

    public int getDisplayOrder() {
        return displayOrder;
    }
}
