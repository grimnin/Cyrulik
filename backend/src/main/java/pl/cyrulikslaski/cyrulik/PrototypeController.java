package pl.cyrulikslaski.cyrulik;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
class PrototypeController {

    private final Resource menu;
    private final ExternalLinks links;

    PrototypeController(
            @Value("classpath:prototype/menu.json") Resource menu,
            @Value("${cyrulik.links.ordering-url}") String orderingUrl,
            @Value("${cyrulik.links.ordering-provider}") String orderingProvider,
            @Value("${cyrulik.links.booking-url}") String bookingUrl) {
        this.menu = menu;
        this.links = new ExternalLinks(orderingUrl, orderingProvider, bookingUrl);
    }

    @GetMapping(value = "/menu", produces = MediaType.APPLICATION_JSON_VALUE)
    Resource menu() {
        return menu;
    }

    @GetMapping("/links")
    ExternalLinks links() {
        return links;
    }

    record ExternalLinks(String orderingUrl, String orderingProvider, String bookingUrl) {}
}
