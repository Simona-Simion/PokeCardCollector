package com.pokecardcollector.api.service;

import com.pokecardcollector.api.dto.PokemonResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.List;
import java.util.Map;
import java.util.HashMap;

@Service
@RequiredArgsConstructor
public class PokemonService {

    private final RestTemplate restTemplate;
    private final Map<Integer, PokemonResponse> cachePokemon = new HashMap<>();

    public PokemonResponse obtenerPokemon(Integer id) {

        if (cachePokemon.containsKey(id)) {
            return cachePokemon.get(id);
        }

        String url = "https://pokeapi.co/api/v2/pokemon/" + id;

        Map<String, Object> response =
                restTemplate.getForObject(url, Map.class);

        String nombre = (String) response.get("name");

        Integer experienciaBase =
                (Integer) response.get("base_experience");

        Integer altura =
                (Integer) response.get("height");

        Integer peso =
                (Integer) response.get("weight");

        Map<String, Object> sprites =
                (Map<String, Object>) response.get("sprites");

        String imagen =
                (String) sprites.get("front_default");

        List<Map<String, Object>> tiposRaw =
                (List<Map<String, Object>>) response.get("types");

        List<String> tipos = tiposRaw.stream()
                .map(tipo -> {
                    Map<String, Object> type =
                            (Map<String, Object>) tipo.get("type");

                    return (String) type.get("name");
                })
                .toList();

        List<Map<String, Object>> statsRaw =
                (List<Map<String, Object>>) response.get("stats");

        Integer hp = extraerStat(statsRaw, "hp");
        Integer ataque = extraerStat(statsRaw, "attack");
        Integer defensa = extraerStat(statsRaw, "defense");
        Integer velocidad = extraerStat(statsRaw, "speed");


        String speciesUrl = "https://pokeapi.co/api/v2/pokemon-species/" + id;

        Map<String, Object> speciesResponse =
                restTemplate.getForObject(speciesUrl, Map.class);

        String descripcion = extraerDescripcion(speciesResponse);
        List<String> movimientos = extraerMovimientos(response);

         PokemonResponse pokemon = PokemonResponse.builder()
                .id(id)
                .numeroPokedex(String.format("#%03d", id))
                .nombre(nombre)
                .imagen(imagen)
                .tipos(tipos)
                .altura(altura / 10.0)
                .peso(peso / 10.0)
                .experienciaBase(experienciaBase)
                .rareza(calcularRareza(experienciaBase))
                .hp(hp)
                .ataque(ataque)
                .defensa(defensa)
                .velocidad(velocidad)
                .descripcion(descripcion)
                .movimientos(movimientos)
                .build();

        cachePokemon.put(id, pokemon);

        return pokemon;
    }

    private Integer extraerStat(List<Map<String, Object>> statsRaw, String nombreStat) {

        return statsRaw.stream()
                .filter(stat -> {
                    Map<String, Object> statInfo =
                            (Map<String, Object>) stat.get("stat");

                    return nombreStat.equals(statInfo.get("name"));
                })
                .map(stat -> (Integer) stat.get("base_stat"))
                .findFirst()
                .orElse(0);
    }

    private String extraerDescripcion(Map<String, Object> speciesResponse) {

        List<Map<String, Object>> textos =
                (List<Map<String, Object>>) speciesResponse.get("flavor_text_entries");

        return textos.stream()
                .filter(entry -> {
                    Map<String, Object> language =
                            (Map<String, Object>) entry.get("language");

                    return "es".equals(language.get("name"));
                })
                .map(entry -> ((String) entry.get("flavor_text"))
                        .replace("\n", " ")
                        .replace("\f", " "))
                .findFirst()
                .orElse("Descripción no disponible");

    }


    private List<String> extraerMovimientos(Map<String, Object> response) {

        List<Map<String, Object>> movimientosRaw =
                (List<Map<String, Object>>) response.get("moves");

        return movimientosRaw.stream()
                .limit(2)
                .map(moveEntry -> {
                    Map<String, Object> move =
                            (Map<String, Object>) moveEntry.get("move");

                    return (String) move.get("name");
                })
                .toList();
    }

    private String calcularRareza(Integer experienciaBase) {

        if (experienciaBase < 100) {
            return "Común";
        }

        if (experienciaBase < 150) {
            return "Infrecuente";
        }

        if (experienciaBase < 200) {
            return "Rara";
        }

        if (experienciaBase < 250) {
            return "Épica";
        }

        return "Legendaria";
    }
}