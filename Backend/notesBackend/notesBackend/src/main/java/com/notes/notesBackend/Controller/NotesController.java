package com.notes.notesBackend.Controller;

import com.notes.notesBackend.Entity.Notes;
import com.notes.notesBackend.Service.NotesService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/notes")
public class NotesController {
    private final NotesService notesService;
    public NotesController(NotesService notesService){
        this.notesService=notesService;
    }
    @GetMapping
    public List<Notes> getAllNotes(){
        return notesService.getAllNotes();
    }
    @GetMapping("/{id}")
        public Notes getnotebyid(@PathVariable Long id){
        return notesService.getNoteById(id);
    }
    @PostMapping
    public Notes createnote(@RequestBody Notes Note){
        return notesService.saveNote(Note);
    }
    @PutMapping("/{id}")
    public Notes updatedNote(@PathVariable Long id,@RequestBody Notes note){
        return notesService.updateNote(id,note);
    }

}
