package com.theyot.vip;

import com.theyot.security.CurrentUser;
import com.theyot.vip.dto.VipBookingRequest;
import com.theyot.vip.dto.VipBookingResponse;
import com.theyot.vip.dto.VipTableResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/vip")
@Tag(name = "VIP Booking")
public class VipController {

    private final VipService vipService;

    public VipController(VipService vipService) {
        this.vipService = vipService;
    }

    @GetMapping("/tables")
    @Operation(summary = "VIP floor plan — table availability")
    public List<VipTableResponse> tables() {
        return vipService.getTables();
    }

    @PostMapping("/book")
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Reserve a VIP table")
    public VipBookingResponse book(@Valid @RequestBody VipBookingRequest request) {
        return vipService.book(CurrentUser.id(), request);
    }
}
