package com.evcharging.evcharging_backend.controller;

import com.evcharging.evcharging_backend.enums.ConnectorType;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Arrays;
import java.util.List;

@RestController
@CrossOrigin
public class ConnectorTypeController {

    @GetMapping("/connector-types")
    public List<String> getAllConnectorTypes() {
        return Arrays.stream(ConnectorType.values())
                .map(Enum::name)
                .toList();
    }
}
